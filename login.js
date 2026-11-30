// Sesión: la petición trae sesión si lleva la cookie `session` con algún valor.
// Todavía no hay almacén de sesiones en el repo, así que sólo se mira que la cookie exista.
export function loginStatus(req) {
  const cookies = req.headers.cookie ?? '';
  const loggedIn = /(?:^|;\s*)session=[^;]+/.test(cookies);
  return [200, { loggedIn }];
}
