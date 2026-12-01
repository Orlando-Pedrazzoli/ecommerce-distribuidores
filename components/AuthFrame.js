import Image from 'next/image';
import SmokeCanvas from './SmokeCanvas';

export default function AuthFrame({ children }) {
  return (
    <div className='relative grid min-h-screen w-full grid-cols-1 gap-3 overflow-x-hidden bg-[#07090c] p-3 lg:grid-cols-[1.08fr_1fr]'>
      <section className='relative min-h-[42vh] lg:min-h-0'>
        <div aria-hidden className='absolute inset-0 -rotate-1 rounded-[28px] bg-[#161c26]' />
        <div aria-hidden className='absolute inset-0 rotate-1 rounded-[28px] bg-[#0e1218] shadow-lg' />
        <div className='relative h-full overflow-hidden rounded-[28px] bg-[#0e1218] shadow-2xl'>
          <SmokeCanvas />
          <div className='absolute left-6 top-6 sm:left-8 sm:top-8'>
            <div className='inline-flex rounded-2xl bg-[#0e1218]/80 px-3 py-2 shadow-sm backdrop-blur-md'>
              <Image
                src='/logo.png'
                alt='Elite Surfing'
                width={220}
                height={56}
                className='h-10 w-auto sm:h-12'
                priority
              />
            </div>
          </div>
          <div className='absolute inset-x-6 bottom-6 hidden max-w-sm sm:block sm:inset-x-8 sm:bottom-8'>
            <p className='text-[28px] font-medium leading-[1.1] tracking-tight text-white'>
              Linha limpa. Acesso direto.
            </p>
            <p className='mt-2 text-[13px] leading-relaxed text-[#8b98a8]'>
              Catálogo, condições e pedidos do seu ponto de venda.
            </p>
          </div>
        </div>
      </section>

      <section className='relative flex items-center justify-center px-2 py-6 sm:px-8 sm:py-12'>
        <div className='w-full max-w-md rounded-[28px] bg-[#f5f7f9] p-8 text-[#1c2433] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]'>
          {children}
        </div>
      </section>
    </div>
  );
}
