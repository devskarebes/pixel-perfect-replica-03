export const API_URL = (import.meta.env['VITE_API_URL'] || 'http://localhost:8080/api/v1').replace(/\/+$/, '');
export function configurationError(): string | null {
  try {
    const url = new URL(API_URL, typeof window === 'undefined' ? 'http://localhost' : window.location.origin);
    if (import.meta.env.PROD && url.protocol !== 'https:') return 'A conexão de produção exige um endereço HTTPS para a API. Solicite a configuração ao responsável pelo sistema.';
    return null;
  } catch { return 'O endereço da API não está configurado corretamente. Contate o responsável pelo sistema.'; }
}
