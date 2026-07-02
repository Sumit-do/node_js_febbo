const express = require("express");

const app = express();
const PORT = 5001;
const MOD = 1000000007n;

function multiply(A, B) {
    return [
        [
            (A[0][0] * B[0][0] + A[0][1] * B[1][0])%MOD,
            (A[0][0] * B[0][1] + A[0][1] * B[1][1])%MOD
        ],
        [
            (A[1][0] * B[0][0] + A[1][1] * B[1][0])%MOD,
            (A[1][0] * B[0][1] + A[1][1] * B[1][1])%MOD
        ]
    ];
}

function power(A, n) {
    let result = [
        [1n, 0n],
        [0n, 1n]
    ];

    while (n > 0n) {
        if (n & 1n)
            result = multiply(result, A);

        A = multiply(A, A);
        n >>= 1n;
    }

    return result;
}

function f(x) {
    x = BigInt(x);

    if (x === 0n) return 0n;
    if (x === 1n) return 1n;

    let M = [
        [1n, 1n],
        [1n, 0n]
    ];

    let P = power(M, x - 1n);

    return P[0][0];
}
const path = require("path");
const staticPath = path.join(__dirname, "../frontend/public");
app.use(express.static(staticPath));



app.get("/", (req, res) => {
  res.sendFile(path.join(staticPath, "index.html"));
});

app.get("/calculate", (req, res) => {
    let x = Number(req.query.x);
    let ii = f(x).toString();
    res.json({
        result : ii 
    });
});

app.listen(PORT, () => {
  console.log(`Server is started on port ${PORT}`);
});