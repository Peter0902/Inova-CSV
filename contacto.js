const form = document.querySelector('#consulta');
const fields = form.elements;
const fallback = document.querySelector('#alternativa');

function validate() {
  const phone = fields.telefono;
  phone.required = fields.canal.value !== 'Correo';
  document.querySelector('#opcional').textContent = phone.required ? 'Obligatorio' : 'Opcional';
  const compact = phone.value.replace(/[\s().-]/g, '');
  phone.setCustomValidity(!phone.value || /^\+?\d{7,15}$/.test(compact)
    ? '' : 'Introduce un teléfono de entre 7 y 15 cifras.');
  fields.mensaje.setCustomValidity(fields.mensaje.value.trim() ? '' : 'Describe brevemente tu consulta.');
  fallback.hidden = true;
}

form.addEventListener('input', validate);
window.addEventListener('pageshow', validate);
form.addEventListener('submit', event => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) return;
  const labels = {nombre:'Nombre', empresa:'Empresa', correo:'Correo', telefono:'Teléfono',
    canal:'Contacto preferido', servicio:'Servicio', mensaje:'\r\nConsulta'};
  const body = Object.entries(labels).filter(([key]) => fields[key].value.trim())
    .map(([key,label]) => label + ': ' + fields[key].value.trim()).join('\r\n');
  fallback.querySelector('textarea').value = body;
  fallback.hidden = false;
  const subject = 'Consulta CSV · ' + fields.servicio.value;
  window.location.href = 'mailto:pgarcia@inovacsv.com?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body);
});
validate();
form.hidden = false;
