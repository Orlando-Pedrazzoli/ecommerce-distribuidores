import Image from 'next/image';
import SmokeCanvas from './SmokeCanvas';

const FATOS = ['Fornecedores e catálogo', 'Pedidos, entregas e histórico', 'Pagamentos e pendências'];

export default function AuthFrame({ children, vidro = false }) {
  const cartao = vidro
    ? 'border border-white/20 bg-white/10 text-white shadow-[0_24px_80px_-28px_rgba(0,0,0,0.75)] backdrop-blur-2xl'
    : 'bg-[#f5f7f9] text-[#1c2433] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]';

  return (
    <div className='relative min-h-[100dvh] overflow-hidden bg-[#07090c] text-white'>
      <div className='absolute inset-0'>
        <SmokeCanvas />
        <div className='absolute inset-0 bg-gradient-to-b from-[#07090c]/25 via-[#07090c]/35 to-[#07090c]/70 lg:bg-gradient-to-r lg:from-[#07090c]/10 lg:via-[#07090c]/25 lg:to-[#07090c]/80' />
      </div>

      <div className='relative grid min-h-[100dvh] lg:grid-cols-[1.12fr_0.88fr]'>
        <aside className='hidden flex-col justify-between px-12 py-12 lg:flex xl:px-16'>
          <Image
            src='/logo.png'
            alt='Elite Surfing'
            width={240}
            height={64}
            className='h-12 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]'
            priority
          />
          <div className='max-w-md'>
            <p className='text-[11px] font-medium uppercase tracking-[0.22em] text-white/55'>
              Portal de distribuidores
            </p>
            <h1 className='mt-3 text-[40px] font-medium leading-[1.05] tracking-tight text-white'>
              Pedidos, pagamentos e o histórico da sua loja.
            </h1>
            <p className='mt-4 text-sm leading-relaxed text-white/70'>
              Peça aos fornecedores, acompanhe cada pedido e veja royalties, pendências e o que
              já passou — no mesmo acesso.
            </p>
            <ul className='mt-8 space-y-2.5 text-sm text-white/85'>
              {FATOS.map(item => (
                <li key={item} className='flex items-center gap-3'>
                  <span className='h-1 w-1 rounded-full bg-white/70' />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className='flex items-center justify-center px-5 py-10 sm:px-8'>
          <div className='w-full max-w-[420px]'>
            <div className='mb-6 flex flex-col items-center text-center lg:hidden'>
              <Image
                src='/logo.png'
                alt='Elite Surfing'
                width={220}
                height={56}
                className='h-11 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]'
                priority
              />
              <p className='mt-4 max-w-xs text-sm leading-relaxed text-white/75'>
                Pedidos aos fornecedores, pagamentos e o histórico da sua operação.
              </p>
            </div>
            <div className={`rounded-[28px] p-7 sm:p-8 ${cartao}`}>{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
