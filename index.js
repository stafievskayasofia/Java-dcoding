const encryptedText = "_китнжсно_зьянеут_н_тог_о_ми_однр_ыьтчазы_с_зь_ае_л_мви___июео_он_,_нммза__жиеовд";

//матрица 9x9
function createMatrixFromText(text, size) {
    const matrix = [];
    for (let i = 0; i < size; i++) {
        matrix.push(text.slice(i * size, (i + 1) * size).split(''));
    }
    return matrix;
}

//из матрицы 9x9 в матрицу 17x17
function unfoldTerrace(matrix9x9) {
    const sizeLarge = 17;
    const largeMatrix = Array.from({ length: sizeLarge }, () => Array(sizeLarge).fill('_'));

    const centerStart = 4; 
    const centerEnd = 12;

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            largeMatrix[centerStart + i][centerStart + j] = matrix9x9[i][j];
        }
    }

    // Верхняя терраса 
    for (let h = 0; h < 4; h++) {
        const sourceRow = 9 + h; 
        const targetRow = h; 

        for (let k = 0; k <= h; k++) {
            const sourceCol = 8 - h + 2 * k; 
            const targetCol = 8 - h + 2 * k; 

            largeMatrix[targetRow][targetCol] = largeMatrix[sourceRow][sourceCol];
            largeMatrix[sourceRow][sourceCol] = '_';
        }
    }

    // Нижняя терраса 
    for (let h = 0; h < 4; h++) {
        const sourceRow = 7 - h;
        const targetRow = 16 - h;

        for (let k = 0; k <= h; k++) {
            const colSource = 8 - h + 2 * k; 
            const colTarget = 8 - h + 2 * k; 

            largeMatrix[targetRow][colTarget] = largeMatrix[sourceRow][colSource];
            largeMatrix[sourceRow][colSource] = '_'; 
        }
    }

    // Левая терраса 
    for (let w = 0; w < 4; w++) {
        const sourceCol = 9 + w; 
        const targetCol = w;

        for (let k = 0; k <= w; k++) {
            const sourceRow = 8 - w + 2 * k;
            const targetRow = 8 - w + 2 * k;

            largeMatrix[targetRow][targetCol] = largeMatrix[sourceRow][sourceCol];
            largeMatrix[sourceRow][sourceCol] = '_';
        }
    }

    // Правая терраса 
    for (let w = 0; w < 4; w++) {
        const sourceCol = 4 + w;  
        const targetCol = 13 + w; 

        for (let k = 0; k < (4 - w); k++) {
            const rowSource = 5 + w + 2 * k;
            const rowTarget = 5 + w + 2 * k;


            largeMatrix[rowTarget][targetCol] = largeMatrix[rowSource][sourceCol];
            largeMatrix[rowSource][sourceCol] = '_';
        }
    }

    return largeMatrix;
}

// с верхней террасы вправо-вниз
function readVariant1(matrix) {
    const size = 17;
    let result = [];
    let row = 0, col = 8;

    while (row < size && col < size) {
        let r = row, c = col;
        while (r < size && c < size) {
            if (matrix[r][c] !== '_') {
                result.push(matrix[r][c]);
            }
            r++;
            c++;
        }
        
        if (col > 0) {
            col--;
        } else {
            row++;
        }
    }
    
    return result.join('');
}

//с правой террасы  влево-вниз
function readVariant2(matrix) {
    const size = 17;
    let result = [];
    let row = 8, col = 16; 

    while (row >= 0 && col >= 0) {
        
        let r = row, c = col;
        while (r < size && c >= 0) {
            if (matrix[r][c] !== '_') {
                result.push(matrix[r][c]);
            }
            r++;
            c--;
        }
        
        if (row > 0) {
            row--;
        } else {
            col--;
        }
    }
    
    return result.join('');
}

// с нижней террасы влево-вверх
function readVariant3(matrix) {
    const size = 17;
    let result = [];
    let row = 16, col = 8; 

    while (row >= 0 && col >= 0) {
        
        let r = row, c = col;
        while (r >= 0 && c >= 0) {
            if (matrix[r][c] !== '_') {
                result.push(matrix[r][c]);
            }
            r--;
            c--;
        }
        
        if (col < size - 1) {
            col++;
        } else {
            row--;
        }
    }
    
    return result.join('');
}

// с левой террасы вправо-вверх
function readVariant4(matrix) {
    const size = 17;
    let result = [];
    let row = 7, col = 0; 

    while (row >= 0 && col < size) {
        
        let r = row, c = col;
        while (r >= 0 && c < size) {
            if (matrix[r][c] !== '_') {
                result.push(matrix[r][c]);
            }
            r--;
            c++;
        }

        if (row < size - 1) {
            row++;
        } else {
            col++;
        }
    }
    
    return result.join('');
}


function decrypt() {
    const size = 9;
    const matrix9x9 = createMatrixFromText(encryptedText, size);
    matrix9x9.forEach(row => console.log(row.join(' ')));

    const matrix17x17 = unfoldTerrace(matrix9x9);
    matrix17x17.forEach(row => console.log(row.join(' ')));
    
    const variant1 = readVariant1(matrix17x17);
    const variant2 = readVariant2(matrix17x17);
    const variant3 = readVariant3(matrix17x17);
    const variant4 = readVariant4(matrix17x17);

    return { variant1, variant2, variant3, variant4 };
}

const results = decrypt();
console.log("Вариант 1:", results.variant1);
console.log("Вариант 2:", results.variant2);
console.log("Вариант 3:", results.variant3);
console.log("Вариант 4:", results.variant4);