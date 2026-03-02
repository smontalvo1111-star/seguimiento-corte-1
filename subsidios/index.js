// SUBSIDIO AL ADULTO MAYOR - Alcaldía de Armenia
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const SALARIO_MINIMO = 1300000;
const pregunta = (texto) => new Promise(resolve => rl.question(texto, resolve));

async function programa() {
  // Variables principales
  let contBeneficiarios60_80 = 0;
  let contBeneficiariosMayor80 = 0;
  let contNoAplica = 0;
  let presupuestoTotal = 0;

  // Solicitar cantidad de personas
  const cantidadPersonas = parseInt(await pregunta('¿Cuántas personas va a registrar? '));
  console.log('\n');

  // Ciclo para registrar personas
  for (let i = 1; i <= cantidadPersonas; i++) {
    const nombre = await pregunta(`Persona ${i} - Nombre completo: `);
    const edad = parseInt(await pregunta(`Persona ${i} - Edad: `));

    let subsidio = 0;
    let porcentaje = 0;
    let categoria = '';

    // Clasificar persona con if/else if/else
    if (edad >= 60 && edad <= 80) {
      subsidio = SALARIO_MINIMO * 0.12;
      porcentaje = 12;
      contBeneficiarios60_80++;
    } else if (edad > 80) {
      subsidio = SALARIO_MINIMO * 0.15;
      porcentaje = 15;
      contBeneficiariosMayor80++;
    } else {
      subsidio = 0;
      porcentaje = 0;
      contNoAplica++;
    }

    // Operador ternario para categoría
    categoria = (edad > 80) ? 'Adulto Mayor Senior' : (edad >= 60) ? 'Adulto Mayor' : 'No aplica';

    // Mostrar información de la persona
    if (subsidio > 0) {
      console.log(`\n--- PERSONA ${i}: ${nombre} ---`);
      console.log(`Edad: ${edad} años`);
      console.log(`Categoría: ${categoria}`);
      console.log(`Subsidio (${porcentaje}%): $${subsidio.toLocaleString('es-CO')}`);
      presupuestoTotal += subsidio;
    } else {
      console.log(`\n--- PERSONA ${i}: ${nombre} ---`);
      console.log(`Edad: ${edad} años`);
      console.log(`Categoría: ${categoria} (no aplica al programa)`);
    }
  }

  // Mostrar resumen final
  const totalBeneficiarios = contBeneficiarios60_80 + contBeneficiariosMayor80;

  console.log('\n\n=== INFORME ALCALDÍA DE ARMENIA ===');
  console.log(`Total registrados: ${cantidadPersonas}`);
  console.log(`Beneficiarios (60-80 años): ${contBeneficiarios60_80} — Subsidio: $${(SALARIO_MINIMO * 0.12).toLocaleString('es-CO')} c/u`);
  console.log(`Beneficiarios (>80 años): ${contBeneficiariosMayor80} — Subsidio: $${(SALARIO_MINIMO * 0.15).toLocaleString('es-CO')} c/u`);
  console.log(`No aplican: ${contNoAplica}`);
  console.log(`PRESUPUESTO TOTAL: $${presupuestoTotal.toLocaleString('es-CO')}`);

  rl.close();
}

programa();