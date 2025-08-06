// Promise = An Object that manages asynchronous operations.
//                    Wrap a Promise Object around {asynchronous code}
//                    "I promise to return a value"
//                    PENDING -> RESOLVED or REJECTED
//                    new Promise((resolve, reject) => {asynchronous code})

// lakukan tugas rumah

// 1. bersihkan rumah
// 2. baca buku
// 3. siram bunga

function bersihkanRumah(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const bersihinrumah = true;

if (bersihinrumah){
    resolve("Saya sudah bersihkan rumah");
}

else{
    reject("Saya belum bersihkan rumah");
}

        resolve("Saya sudah bersihkan rumah");
    }, 3000);
    });
}

function bacaBuku(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const bacabuku = true;

if (bacabuku){
    resolve("Saya sudah baca buku");
}

else{
    reject("Saya belum baca buku");
}

        resolve("Saya sudah baca buku");
    }, 1000);
    });
}

function siramBunga(){

    return new Promise((resolve, reject) => {
        setTimeout(() => {

const sirambunga = true;

if (sirambunga){
    resolve("Saya sudah siram bunga");
}

else{
    reject("Saya belum siram bunga");
}

        resolve("Saya sudah siram bunga");
    }, 500);
    });
}

bersihkanRumah().then(value => {console.log(value); return bacaBuku()})
                .then(value => {console.log(value); return siramBunga()})
                .then(value => {console.log(value); console.log("Semua tugas rumah sudah selesai!")});