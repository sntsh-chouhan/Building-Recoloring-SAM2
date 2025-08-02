import { Paintbrush } from 'lucide-react';

export default function Header() {
  return (
    <header id="main-header">
      <Paintbrush id="header-icon" size={28} />
      <h1>AI Wall Painter</h1>
    </header>
  );
}