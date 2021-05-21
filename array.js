const nama = ["budi", "roy", "sinta"];

// nama.forEach( function(item, index, array) {
//     console.log(item, index);
// })

// nama.push("dewi")
// const namaBaru = nama.slice();

// nama.pop();
// console.log("Nama : ", nama);
// console.log("Nama baru : ", namaBaru);

// nama.splice(nama.indexOf("roy"), 1);

// console.log(
//     nama.reduce(
//         function(acc, siswa, ke) {
//             acc[siswa] = `siswa ke ${ke + 1}`;

//             return acc
//         }, {}
//     )
// );

// for (let index = 0; index < nama.length; index++) {
//     const element = nama[index];
//     console.log(element);
// }

// let index = 0
// while (index < nama.length) {
//     const element = nama[index];
//     console.log(element);
//     index++;
// }

console.log(
    nama.filter( function(siswa, ke) {
        return siswa === "roy";
    })
    .map(
        function(nama, ke){
            return `${nama} adalah siswa ke ${ke+1}`
        }
    )
);