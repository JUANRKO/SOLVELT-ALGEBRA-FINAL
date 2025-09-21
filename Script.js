document.addEventListener("DOMContentLoaded", function () {
    // Manejar el formulario de registro
    document.getElementById("registroForm")?.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value;
        const confirmarContrasena = document.getElementById("confirmarContrasena").value;
        const mensaje = document.getElementById("mensaje");

        mensaje.textContent = "";

        if (contrasena !== confirmarContrasena) {
            mensaje.style.color = "red";
            mensaje.textContent = "⚠️ Las contraseñas no coinciden. Por favor, inténtalo de nuevo.";
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuarioExistente = usuarios.find((usuario) => usuario.correo === correo);

        if (usuarioExistente) {
            mensaje.style.color = "red";
            mensaje.textContent = "⚠️ El correo ya está registrado. Intenta iniciar sesión.";
            return;
        }

        const nuevoUsuario = { nombre, apellido, correo, contrasena };
        usuarios.push(nuevoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        mensaje.style.color = "green";
        mensaje.textContent = "✔️ ¡Registro exitoso! Redirigiendo...";

        setTimeout(() => {
            window.location.href = "Inicio.html";
        }, 2000);
    });

    // Manejar el formulario de inicio de sesión
    document.getElementById("form-login")?.addEventListener("submit", function (event) {
        event.preventDefault();

        const correo = document.getElementById("login-email").value.trim();
        const contrasena = document.getElementById("login-password").value.trim();
        const mensajeLogin = document.getElementById("mensaje-login");

        mensajeLogin.textContent = "";

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuarioValido = usuarios.find(
            (usuario) => usuario.correo === correo && usuario.contrasena === contrasena
        );

        if (usuarioValido) {
            mensajeLogin.style.color = "green";
            mensajeLogin.textContent = `✔️ ¡Bienvenido, ${usuarioValido.nombre}! Redirigiendo...`;
            setTimeout(() => {
                window.location.href = "Seleccion.html";
            }, 2000);
        } else {
            mensajeLogin.style.color = "red";
            mensajeLogin.textContent = "⚠️ Correo o contraseña incorrectos. Intenta nuevamente.";
        }
    });
});

// Función para redirigir a los ejercicios
function selectExercise(exerciseNumber) {
    if (exerciseNumber === 1) {
        window.location.href = "Ecuaciones.html"; // Redirige a la página de Ecuaciones Lineales
    } else if (exerciseNumber === 2) {
        window.location.href = "SeleccionMatrices.html"; // Redirige a la página de Matrices
    }
}
/*resolver ecuaciones lineales*/
function parseEquation(equation) {
    const regex = /([+-]?\d*)x\s*([+-]?\d*)y\s*([+-]?\d*)z\s*=\s*([+-]?\d+)/;
    const match = equation.replace(/\s+/g, "").match(regex);

    if (!match) {
        throw new Error("Formato de ecuación inválido. Asegúrese de usar el formato correcto.");
    }

    return {
        a1: parseFloat(match[1] || "1"),
        b1: parseFloat(match[2] || "1"),
        c1: parseFloat(match[3] || "1"),
        d1: parseFloat(match[4] || "0")
    };
}

function resolverSistema() {
    const eq1 = document.getElementById("eq1").value;
    const eq2 = document.getElementById("eq2").value;
    const eq3 = document.getElementById("eq3").value;

    if (!eq1 || !eq2 || !eq3) {
        document.getElementById("resultado").innerHTML = "Por favor ingrese todas las ecuaciones.";
        return;
    }

    try {
        const eq1Parsed = parseEquation(eq1);
        const eq2Parsed = parseEquation(eq2);
        const eq3Parsed = parseEquation(eq3);

        const A = [
            [eq1Parsed.a1, eq1Parsed.b1, eq1Parsed.c1, eq1Parsed.d1],
            [eq2Parsed.a1, eq2Parsed.b1, eq2Parsed.c1, eq2Parsed.d1],
            [eq3Parsed.a1, eq3Parsed.b1, eq3Parsed.c1, eq3Parsed.d1]
        ];

        const soluciones = gaussElimination(A);

        if (soluciones) {
            document.getElementById("resultado").innerHTML =
                `La solución es: x = ${soluciones[0].toFixed(2)}, y = ${soluciones[1].toFixed(2)}, z = ${soluciones[2].toFixed(2)}`;
        } else {
            document.getElementById("resultado").innerHTML = "El sistema no tiene solución o es inconsistente.";
        }
    } catch (error) {
        document.getElementById("resultado").innerHTML = "Error al resolver el sistema: " + error.message;
    }
}

function gaussElimination(matrix) {
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
                maxRow = k;
            }
        }

        [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];

        if (matrix[i][i] === 0) {
            return null; // El sistema no tiene solución
        }

        for (let k = i + 1; k < n; k++) {
            const factor = matrix[k][i] / matrix[i][i];
            for (let j = i; j < n + 1; j++) {
                matrix[k][j] -= factor * matrix[i][j];
            }
        }
    }

    const soluciones = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        soluciones[i] = matrix[i][n] / matrix[i][i];
        for (let k = i - 1; k >= 0; k--) {
            matrix[k][n] -= matrix[k][i] * soluciones[i];
        }
    }

    return soluciones;
}

document.addEventListener("DOMContentLoaded", function () {
    // Manejar el formulario de selección de ejercicios de matrices
    const botonesMatrices = document.querySelectorAll('button[type="button"]');
    
    botonesMatrices.forEach(button => {
        button.addEventListener("click", function () {
            const ejercicioSeleccionado = button.textContent;

            // Redirigir al ejercicio seleccionado según el botón presionado
            if (ejercicioSeleccionado === "Suma de Matrices") {
                window.location.href = "SumaMatrices.html"; // Página de Suma de Matrices
            } else if (ejercicioSeleccionado === "Resta de Matrices") {
                window.location.href = "RestaMatrices.html"; // Página de Resta de Matrices
            } else if (ejercicioSeleccionado === "Multiplicación de Matrices") {
                window.location.href = "MultiplicacionMatrices.html"; // Página de Multiplicación de Matrices
            }
        });
    });

    // Función para el botón "Salir al Menú"
    const salirBtn = document.getElementById("salir-btn");
    if (salirBtn) {
        salirBtn.addEventListener("click", function () {
            window.location.href = "Seleccion.html"; // Regresar al menú de selección de ejercicios
        });
    }
});

/*funcion para la suma de matrices */

document.addEventListener("DOMContentLoaded", () => {
    const sizeScreen = document.getElementById("matrixSizeScreen");
    const inputScreen = document.getElementById("matrixInputScreen");
    const rowsInput = document.getElementById("rows");
    const colsInput = document.getElementById("cols");
    const generateMatricesBtn = document.getElementById("generateMatrices");
    const backToSizeBtn = document.getElementById("backToSize");

    const sumMatricesBtn = document.getElementById("sumMatrices");
  
    const matrixAContainer = document.getElementById("matrixAContainer");
    const matrixBContainer = document.getElementById("matrixBContainer");
    const resultContainer = document.getElementById("resultContainer");
  
    let rows = 0, cols = 0;
  
    // Cambiar a la pantalla de ingreso de matrices
    generateMatricesBtn.addEventListener("click", () => {
      rows = parseInt(rowsInput.value);
      cols = parseInt(colsInput.value);
  
      if (rows > 0 && cols > 0) {
        sizeScreen.classList.add("hidden");
        inputScreen.classList.remove("hidden");
        generateMatrixInputs(matrixAContainer, "A");
        generateMatrixInputs(matrixBContainer, "B");
        generateResultMatrix(resultContainer);
      } else {
        alert("Ingrese un número válido de filas y columnas.");
      }
    });
  
    // Volver a la pantalla de tamaño de matrices
    backToSizeBtn.addEventListener("click", () => {
      inputScreen.classList.add("hidden");
      sizeScreen.classList.remove("hidden");
      matrixAContainer.innerHTML = "";
      matrixBContainer.innerHTML = "";
      resultContainer.innerHTML = "";
    });
  
    // Generar inputs para matrices
    function generateMatrixInputs(container, matrixName) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const input = document.createElement("input");
          input.type = "number";
          input.step = "any"; // Permitir decimales
          input.placeholder = `${matrixName}[${i + 1},${j + 1}]`;
          input.classList.add("matrixInput");
          rowDiv.appendChild(input);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Generar contenedor para el resultado
    function generateResultMatrix(container) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const resultCell = document.createElement("span");
          resultCell.classList.add("resultCell");
          resultCell.textContent = "0.00";
          rowDiv.appendChild(resultCell);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Sumar matrices
    sumMatricesBtn.addEventListener("click", () => {
      const matrixA = getMatrixValues(matrixAContainer);
      const matrixB = getMatrixValues(matrixBContainer);
  
      if (matrixA && matrixB) {
        const result = sumMatrices(matrixA, matrixB);
        displayResult(result, resultContainer);
      } else {
        alert("Complete todos los valores de las matrices.");
      }
    });
  
    // Obtener valores de una matriz
    function getMatrixValues(container) {
      const values = [];
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const rowInputs = rows[i].children;
        const rowValues = [];
        for (let j = 0; j < rowInputs.length; j++) {
          const value = parseFloat(rowInputs[j].value);
          if (isNaN(value)) return null;
          rowValues.push(value);
        }
        values.push(rowValues);
      }
      return values;
    }
  
    // Sumar dos matrices
    function sumMatrices(matrixA, matrixB) {
      const result = [];
      for (let i = 0; i < matrixA.length; i++) {
        const row = [];
        for (let j = 0; j < matrixA[i].length; j++) {
          row.push(matrixA[i][j] + matrixB[i][j]);
        }
        result.push(row);
      }
      return result;
    }
  
    // Mostrar resultado como matriz
    function displayResult(matrix, container) {
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const cells = rows[i].children;
        for (let j = 0; j < cells.length; j++) {
          cells[j].textContent = matrix[i][j].toFixed(2);
        }
      }
    }
  });
  /*funcion para la resta de matrices*/
document.addEventListener("DOMContentLoaded", () => {
    const sizeScreen = document.getElementById("matrixSelectionScreen");
    const inputScreen = document.getElementById("matrixInputScreen");
    const rowsInput = document.getElementById("rows");
    const colsInput = document.getElementById("cols");
    const generateMatricesBtn = document.getElementById("generateMatrices");
    const backToSizeBtn = document.getElementById("backToSize");
  
    const subtractMatricesBtn = document.getElementById("subtractMatrices");
  
    const matrixAContainer = document.getElementById("matrixAContainer");
    const matrixBContainer = document.getElementById("matrixBContainer");
    const resultContainer = document.getElementById("resultContainer");
  
    let rows = 0, cols = 0;
  
    // Cambiar a la pantalla de ingreso de matrices
    generateMatricesBtn.addEventListener("click", () => {
      rows = parseInt(rowsInput.value);
      cols = parseInt(colsInput.value);
  
      if (rows > 0 && cols > 0) {
        sizeScreen.classList.add("hidden");
        inputScreen.classList.remove("hidden");
        generateMatrixInputs(matrixAContainer, "A");
        generateMatrixInputs(matrixBContainer, "B");
        generateResultMatrix(resultContainer);
      } else {
        alert("Ingrese un número válido de filas y columnas.");
      }
    });
  
    // Volver a la pantalla de tamaño de matrices
    backToSizeBtn.addEventListener("click", () => {
      inputScreen.classList.add("hidden");
      sizeScreen.classList.remove("hidden");
      matrixAContainer.innerHTML = "";
      matrixBContainer.innerHTML = "";
      resultContainer.innerHTML = "";
    });
  
    // Generar inputs para matrices
    function generateMatrixInputs(container, matrixName) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const input = document.createElement("input");
          input.type = "number";
          input.step = "any"; // Permitir decimales
          input.placeholder = `${matrixName}[${i + 1},${j + 1}]`;
          input.classList.add("matrixInput");
          rowDiv.appendChild(input);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Generar contenedor para el resultado
    function generateResultMatrix(container) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const resultCell = document.createElement("span");
          resultCell.classList.add("resultCell");
          resultCell.textContent = "0.00";
          rowDiv.appendChild(resultCell);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Restar matrices
    subtractMatricesBtn.addEventListener("click", () => {
      const matrixA = getMatrixValues(matrixAContainer);
      const matrixB = getMatrixValues(matrixBContainer);
  
      if (matrixA && matrixB) {
        const result = subtractMatrices(matrixA, matrixB);
        displayResult(result, resultContainer);
      } else {
        alert("Complete todos los valores de las matrices.");
      }
    });
  
    // Obtener valores de una matriz
    function getMatrixValues(container) {
      const values = [];
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const rowInputs = rows[i].children;
        const rowValues = [];
        for (let j = 0; j < rowInputs.length; j++) {
          const value = parseFloat(rowInputs[j].value);
          if (isNaN(value)) return null;
          rowValues.push(value);
        }
        values.push(rowValues);
      }
      return values;
    }
  
    // Restar dos matrices
    function subtractMatrices(matrixA, matrixB) {
      const result = [];
      for (let i = 0; i < matrixA.length; i++) {
        const row = [];
        for (let j = 0; j < matrixA[i].length; j++) {
          row.push(matrixA[i][j] - matrixB[i][j]);
        }
        result.push(row);
      }
      return result;
    }
  
    // Mostrar resultado como matriz
    function displayResult(matrix, container) {
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const cells = rows[i].children;
        for (let j = 0; j < cells.length; j++) {
          cells[j].textContent = matrix[i][j].toFixed(2);
        }
      }
    }
  });

  /*Funcion para la multiplicacion de matrices*/
  
  document.addEventListener("DOMContentLoaded", () => {
    const matrixASelection = document.getElementById("matrixASelectionScreen");
    const matrixBSelection = document.getElementById("matrixBSelectionScreen");
    const matrixInputScreen = document.getElementById("matrixInputScreen");
  
    const rowsAInput = document.getElementById("rowsA");
    const colsAInput = document.getElementById("colsA");
    const rowsBInput = document.getElementById("rowsB");
    const colsBInput = document.getElementById("colsB");
  
    const nextToMatrixBBtn = document.getElementById("nextToMatrixB");
    const backToMatrixABtn = document.getElementById("backToMatrixA");
    const generateMatricesBtn = document.getElementById("generateMatrices");
    const backToMatrixBBtn = document.getElementById("backToMatrixB");
    const multiplyMatricesBtn = document.getElementById("multiplyMatrices");
  
    const matrixAContainer = document.getElementById("matrixAContainer");
    const matrixBContainer = document.getElementById("matrixBContainer");
    const resultContainer = document.getElementById("resultContainer");
  
    let rowsA = 0, colsA = 0, colsB = 0;
  
    // Ir a la pantalla de Matriz B
    nextToMatrixBBtn.addEventListener("click", () => {
      rowsA = parseInt(rowsAInput.value);
      colsA = parseInt(colsAInput.value);
  
      if (rowsA > 0 && colsA > 0) {
        rowsBInput.value = colsA; // Filas de B = Columnas de A
        matrixASelection.classList.add("hidden");
        matrixBSelection.classList.remove("hidden");
      } else {
        alert("Ingrese dimensiones válidas para Matriz A.");
      }
    });
  
    // Volver a la pantalla de Matriz A
    backToMatrixABtn.addEventListener("click", () => {
      matrixBSelection.classList.add("hidden");
      matrixASelection.classList.remove("hidden");
    });
  
    // Ir a la pantalla de ingreso de valores
    generateMatricesBtn.addEventListener("click", () => {
      colsB = parseInt(colsBInput.value);
  
      if (colsB > 0) {
        matrixBSelection.classList.add("hidden");
        matrixInputScreen.classList.remove("hidden");
        generateMatrixInputs(matrixAContainer, rowsA, colsA, "A");
        generateMatrixInputs(matrixBContainer, colsA, colsB, "B");
        generateResultMatrix(resultContainer, rowsA, colsB);
      } else {
        alert("Ingrese dimensiones válidas para Matriz B.");
      }
    });
  
    // Volver a la pantalla de Matriz B
    backToMatrixBBtn.addEventListener("click", () => {
      matrixInputScreen.classList.add("hidden");
      matrixBSelection.classList.remove("hidden");
      matrixAContainer.innerHTML = "";
      matrixBContainer.innerHTML = "";
      resultContainer.innerHTML = "";
    });
  
    // Generar inputs para matrices
    function generateMatrixInputs(container, rows, cols, matrixName) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const input = document.createElement("input");
          input.type = "number";
          input.step = "any"; // Permitir decimales
          input.placeholder = `${matrixName}[${i + 1},${j + 1}]`;
          input.classList.add("matrixInput");
          rowDiv.appendChild(input);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Generar contenedor para el resultado
    function generateResultMatrix(container, rows, cols) {
      container.innerHTML = "";
      for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement("div");
        for (let j = 0; j < cols; j++) {
          const resultCell = document.createElement("span");
          resultCell.classList.add("resultCell");
          resultCell.textContent = "0.00";
          rowDiv.appendChild(resultCell);
        }
        container.appendChild(rowDiv);
      }
    }
  
    // Multiplicar matrices
    multiplyMatricesBtn.addEventListener("click", () => {
      const matrixA = getMatrixValues(matrixAContainer);
      const matrixB = getMatrixValues(matrixBContainer);
  
      if (matrixA && matrixB) {
        const result = multiplyMatrices(matrixA, matrixB);
        displayResult(result, resultContainer);
      } else {
        alert("Complete todos los valores de las matrices.");
      }
    });
  
    // Obtener valores de una matriz
    function getMatrixValues(container) {
      const values = [];
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const rowInputs = rows[i].children;
        const rowValues = [];
        for (let j = 0; j < rowInputs.length; j++) {
          const value = parseFloat(rowInputs[j].value);
          if (isNaN(value)) return null;
          rowValues.push(value);
        }
        values.push(rowValues);
      }
      return values;
    }
  
    // Multiplicar dos matrices
    function multiplyMatrices(matrixA, matrixB) {
      const result = [];
      for (let i = 0; i < matrixA.length; i++) {
        const row = [];
        for (let j = 0; j < matrixB[0].length; j++) {
          let sum = 0;
          for (let k = 0; k < matrixA[0].length; k++) {
            sum += matrixA[i][k] * matrixB[k][j];
          }
          row.push(sum);
        }
        result.push(row);
      }
      return result;
    }
  
    // Mostrar resultado
    function displayResult(result, container) {
      const rows = container.children;
      for (let i = 0; i < rows.length; i++) {
        const rowCells = rows[i].children;
        for (let j = 0; j < rowCells.length; j++) {
          rowCells[j].textContent = result[i][j].toFixed(2);
        }
      }
    }
  });
  