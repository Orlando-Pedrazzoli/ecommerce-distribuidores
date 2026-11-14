// PAGES/API/PRODUTOS/[FORNECEDOR].JS - CATÁLOGO DE UM FORNECEDOR (DISTRIBUIDOR)
// ===================================
// As categorias do filtro são calculadas a partir dos PRODUTOS ATIVOS do
// fornecedor, não só da lista cadastrada em /admin/fornecedores:
//   • categoria cadastrada sem produtos  -> não aparece (evita filtros vazios)
//   • produto com categoria fora da lista (renomeada/apagada no cadastro)
//                                        -> continua a aparecer no filtro
// A ordem segue a lista do fornecedor; as que não estão na lista vão no fim
// por ordem alfabética.

import dbConnect from '../../../lib/mongodb';
import Produto from '../../../models/Produto';
import Fornecedor from '../../../models/Fornecedor';
import { requireAuth } from '../../../lib/auth';
import { fornecedorPublico } from '../../../lib/fornecedores';

const escaparRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();

    const codigo = String(req.query.fornecedor || '').toUpperCase();
    const categoria = String(req.query.categoria || '').trim();

    const fornecedorDoc = await Fornecedor.findOne({ codigo, ativo: true });
    if (!fornecedorDoc) {
      return res.status(404).json({ message: 'Fornecedor não encontrado', codigo });
    }

    const base = { fornecedorId: fornecedorDoc._id, ativo: true };
    const filtro = { ...base };
    if (categoria && categoria !== 'Todas') {
      // Tolerante a maiúsculas/minúsculas e espaços nas pontas
      filtro.categoria = new RegExp(`^\\s*${escaparRegex(categoria)}\\s*$`, 'i');
    }

    const [produtos, contagens] = await Promise.all([
      Produto.find(filtro).populate('fornecedorId', 'nome codigo').sort({ nome: 1 }),
      Produto.aggregate([
        { $match: base },
        { $group: { _id: { $trim: { input: '$categoria' } }, total: { $sum: 1 } } },
      ]),
    ]);

    // Junta contagens que só diferem em maiúsculas/minúsculas
    const porChave = new Map(); // chave lower -> { nome, total }
    for (const c of contagens) {
      const nome = c._id || 'Sem categoria';
      const k = nome.toLowerCase();
      const atual = porChave.get(k);
      if (atual) atual.total += c.total;
      else porChave.set(k, { nome, total: c.total });
    }

    // Ordem: primeiro a lista do fornecedor (usando o nome cadastrado), depois as restantes
    const categorias = [];
    const contagemCategorias = {};
    for (const nomeCadastro of fornecedorDoc.categorias || []) {
      const k = String(nomeCadastro).trim().toLowerCase();
      const item = porChave.get(k);
      if (!item) continue;
      categorias.push(item.nome);
      contagemCategorias[item.nome] = item.total;
      porChave.delete(k);
    }
    [...porChave.values()]
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
      .forEach(item => {
        categorias.push(item.nome);
        contagemCategorias[item.nome] = item.total;
      });

    const totalGeral = Object.values(contagemCategorias).reduce((s, n) => s + n, 0);

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({
      produtos,
      fornecedor: fornecedorPublico(fornecedorDoc),
      categorias,
      contagemCategorias,
      total: produtos.length,
      totalGeral,
    });
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    return res.status(500).json({ message: 'Erro interno do servidor' });
  }
}

export default requireAuth(handler);
