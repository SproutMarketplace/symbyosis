import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/logo.png"
      alt="Symbiosis Logo"
      width={140}
      height={32}
      priority
    />
  );
}
