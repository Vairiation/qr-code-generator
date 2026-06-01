let typeNumber = 4;
let errorCorrectionLevel = 'L';
let qr = qrcode(typeNumber, errorCorrectionLevel);
let url = 'example.com';

// function getUrl {
//     const url = document.querySelector(".url")
// };

function submitForm() {
    qr.addData(url);
    qr.make();
    document.getElementById('placeHolder').innerHTML = qr.createSvgTag();
};

const submitButton = document.querySelector('button');

submitButton.addEventListener('click', submitForm);

// qr.addData('example.com');
// qr.make();
// document.getElementById('placeHolder').innerHTML = qr.createSvgTag();