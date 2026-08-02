/**
 * Itens que o content expõe na prateleira "universos" da home (contrato §1.2, D-003).
 *
 * Carregado por `() => import(...)` — só quando a home pede, então o dataset
 * não entra no boot da web.
 *
 * Vazio enquanto o dado não é extraído pra cá: o contrato já existe e a home já
 * sabe consumir. Melhor vazio declarado do que número inventado.
 */

/** @returns {Promise<Array<{selo:string,titulo:string,linha:string}>>} */
export async function itensDaHome() {
  return [];
}

export default itensDaHome;
