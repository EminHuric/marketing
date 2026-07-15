// Početni (seed) podaci za statistike na početnoj stranici.
// Stvarni podaci se posle prvog uvoza čuvaju u Firestore i menjaju kroz /admin panel.
// value: broj napisan tačno onako kako treba da se prikaže na kraju animacije (npr. "5.3M+")
export const stats = [
  { icon: '👁️', label: 'Mjesečnih pregleda', value: '5.3M+' },
  { icon: '👥', label: 'Pratilaca', value: '80K+' },
  { icon: '📢', label: 'Objavljenih oglasa', value: '13K+' },
  { icon: '⭐', label: 'Zadovoljnih klijenata', value: '250+' },
]
