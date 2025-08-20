import Image from 'next/image';

export function Logo() {
  return (
    <Image
      src="/logo.png"
      alt="Symbiosis Logo"
      width={120}
      height={28}
      priority
    />
  );
}
