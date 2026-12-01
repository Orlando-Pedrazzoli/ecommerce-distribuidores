import SmokeCanvas from './SmokeCanvas';

const FATOS = ['Fornecedores e catálogo', 'Pedidos e histórico', 'Pagamentos e pendências'];

function LogoMarca() {
  return (
    <img
      src='/logo.png'
      alt='Elite Surfing'
      width={1396}
      height={585}
      className='h-11 w-auto max-w-full object-contain sm:h-12 lg:h-14'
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

      <div className='relative flex min-h-[100dvh] items-center justify-center px-4 py-8 sm:px-8 sm:py-12'>
        <div className='grid w-full max-w-md items-center gap-7 sm:gap-9 lg:max-w-5xl lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20'>
          {/* Marca + apresentação. No mobile fica só o logo e a etiqueta, para o formulário aparecer logo. */}
          <aside className='flex flex-col items-center text-center lg:items-start lg:text-left'>
            <LogoMarca />
            <p className='mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60 lg:mt-10'>
              Portal de distribuidores
            </p>

            <div className='hidden lg:block'>
              <h1 className='mt-3 max-w-md text-4xl font-medium leading-[1.1] tracking-tight text-white'>
                Pedidos, pagamentos e o histórico da sua loja.
              </h1>
              <p className='mt-4 max-w-md text-[15px] leading-relaxed text-white/70'>
                Peça aos fornecedores, acompanhe cada pedido e veja pagamentos e pendências — tudo
                no mesmo acesso.
              </p>
              <ul className='mt-7 space-y-3 text-sm text-white/85'>
                {FATOS.map(item => (
                  <li key={item} className='flex items-center gap-3'>
                    <span className='flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10'>
                      <svg className='h-3 w-3 text-white/80' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={3} d='M5 13l4 4L19 7' />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className={`w-full rounded-[24px] p-6 sm:rounded-[28px] sm:p-8 ${cartao}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
