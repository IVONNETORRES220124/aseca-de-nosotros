// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA4GgSIzi1iRH3Zy_dtk0lWfNqG-OJE4Q0",
  authDomain: "gestion-vivero.firebaseapp.com",
  projectId: "gestion-vivero",
  storageBucket: "gestion-vivero.firebasestorage.app",
  messagingSenderId: "612474780391",
  appId: "1:612474780391:web:495c8ae325c0b2510e0042",
  measurementId: "G-3Z00FMDNKK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);




    document.addEventListener('DOMContentLoaded', () => {
      const tableBody = document.querySelector('#conceptosTable tbody');
      const addRowBtn = document.getElementById('addRowBtn');

      addRowBtn.addEventListener('click', () => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td><input type="text" name="descripcion[]" class="form-control" required></td>
          <td><input type="number" name="cantidad[]" class="form-control cantidad" min="1" step="any" value="1" required></td>
          <td><input type="number" name="precioUnitario[]" class="form-control precioUnitario" min="0" step="any" value="0" required></td>
          <td><input type="number" name="descuento[]" class="form-control descuento" min="0" step="any" value="0"></td>
          <td><input type="number" name="tasaIVA[]" class="form-control tasaIVA" min="0" step="any" value="16" required></td>
          <td><input type="text" name="importe[]" class="form-control importe" readonly value="0"></td>
          <td><button type="button" class="btn btn-danger btn-sm btn-remove">Eliminar</button></td>
        `;
        tableBody.appendChild(row);

        const inputs = row.querySelectorAll('.cantidad, .precioUnitario, .descuento, .tasaIVA');
        inputs.forEach(input => input.addEventListener('input', updateRow));
        row.querySelector('.btn-remove').addEventListener('click', () => {
          row.remove();
          calcularResumen();
        });

        updateRow.call(row);
      });

      function updateRow() {
        const row = this.closest('tr');
        const cantidad = parseFloat(row.querySelector('.cantidad').value) || 0;
        const precio = parseFloat(row.querySelector('.precioUnitario').value) || 0;
        const descuento = parseFloat(row.querySelector('.descuento').value) || 0;
        const tasa = parseFloat(row.querySelector('.tasaIVA').value) || 0;

        const base = cantidad * precio;
        const afterDesc = base - descuento;
        const iva = afterDesc * (tasa / 100);
        const importe = afterDesc + iva;

        row.querySelector('.importe').value = importe.toFixed(2);
        calcularResumen();
      }

      function calcularResumen() {
        let subtotal = 0;
        let totalIva = 0;
        const rows = tableBody.querySelectorAll('tr');
        rows.forEach(row => {
          const cantidad = parseFloat(row.querySelector('.cantidad').value) || 0;
          const precio = parseFloat(row.querySelector('.precioUnitario').value) || 0;
          const descuento = parseFloat(row.querySelector('.descuento').value) || 0;
          const tasa = parseFloat(row.querySelector('.tasaIVA').value) || 0;

          const base = cantidad * precio;
          const afterDesc = base - descuento;
          const iva = afterDesc * (tasa / 100);

          subtotal += afterDesc;
          totalIva += iva;
        });

        const totalGeneral = subtotal + totalIva;
        document.getElementById('subtotal').value = subtotal.toFixed(2);
        document.getElementById('totalIva').value = totalIva.toFixed(2);
        document.getElementById('totalGeneral').value = totalGeneral.toFixed(2);
      }

      // al cargar una fila de inicio
      addRowBtn.click();

      document.getElementById('facturaForm').addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Formulario listo. Verifica los datos antes de continuar.');
        // Aquí puedes enviar al servidor o generar PDF
      });
    });
