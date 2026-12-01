import SmokeCanvas from './SmokeCanvas';

const FATOS = ['Fornecedores e catálogo', 'Pedidos, entregas e histórico', 'Pagamentos e pendências'];

function LogoMarca() {
  return (
    <img
      src='/logo.png'
      alt='Elite Surfing'
      width={1396}
      height={585}
      style={{ height: '3.25rem', width: 'auto', maxWidth: '100%', objectFit: 'contain' }}
    />
  );
}

export default function AuthFrame({ children, vidro = false }) {
  const cartao = vidro
    ? 'border border-white/20 bg-white/10 text-white shadow-[0_24px_80px_-28px_rgba(0,0,0,0.75)] backdrop-blur-2xl'
    : 'bg-[#f5f7f9] text-[#1c2433] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]';

  return (
    <div className='relative min-h-[100dvh] overflow-x-hidden bg-[#07090c] text-white'>
      <div className='absolute inset-0'>
        <SmokeCanvas />
        <div className='absolute inset-0 bg-[#07090c]/45' />
      </div>

      <div className='relative flex min-h-[100dvh] items-center justify-center px-5 py-12 sm:px-8'>
        <div className='flex w-full max-w-5xl flex-col items-center'>
          <LogoMarca />

          <div className='mt-10 grid w-full items-center gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-16'>
            <aside className='mx-auto max-w-md text-center lg:mx-0 lg:max-w-none lg:text-left'>
              <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-white/55'>
                Portal de distribuidores
              </p>
              <h1 className='mt-3 text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl'>
                Pedidos, pagamentos e o histórico da sua loja.
              </h1>
              <p className='mt-4 text-sm leading-relaxed text-white/70'>
                Peça aos fornecedores, acompanhe cada pedido e veja royalties, pendências e o que
                já passou — no mesmo acesso.
              </p>
              <ul className='mt-6 space-y-2.5 text-sm text-white/85'>
                {FATOS.map(item => (
                  <li key={item} className='flex items-center justify-center gap-3 lg:justify-start'>
                    <span className='h-1 w-1 shrink-0 rounded-full bg-white/70' />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>

            <div className={`w-full rounded-[28px] p-7 sm:p-8 ${cartao}`}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
