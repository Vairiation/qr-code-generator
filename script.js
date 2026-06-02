/*
Pseudocode:

When the form is submitted
  stop the page from refreshing
  read the input value from form
  create a new, fresh QR code
  add the input value as QR data -- done
  make the QR code -- done
  render the QR as SVG -- done
  place the SVG inside the preview div -- done
*/


let typeNumber = 4;
let errorCorrectionLevel = 'L';
let EXAMPLEURL = 'example.com';
let url = EXAMPLEURL;

const form = document.querySelector('form');

form.addEventListener('submit', function(event){ // adds event listener to form which triggers the below function
    event.preventDefault(); // prevents page reload

    url = document.querySelector('#url').value.trim(); // sets url variable as the url input from form
    
    // renderQrCode(url);

    if (document.querySelector('#url').value.trim() === '') {   
    alert('No URL Was Submitted')
    }

    else {
        renderQrCode(url);
    };
}
);

function renderQrCode() {
    let qr = qrcode(typeNumber, errorCorrectionLevel); // by declaring variable in the function, it is refreshed each time the function runs

    qr.addData(url); // add the url input as QR data
    qr.make(); // make the QR code

    document.getElementById('placeHolder').innerHTML = qr.createSvgTag(); // render the QR as SVG and place in Div
    document.getElementById('urlPreview').textContent = url; // displays url used for qr code
}

renderQrCode(url);