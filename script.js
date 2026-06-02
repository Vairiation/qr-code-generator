/*
Pseudocode for Pulling Form Data to Generate QR Code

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
let qrFile = '';

const form = document.querySelector('form');


form.addEventListener('submit', function(event){ // adds event listener to form which triggers the below function
    event.preventDefault(); // prevents page reload

    let url = document.querySelector('#url').value.trim(); // sets url variable as the url input from form

    if (url === '') {   
    alert('No URL Was Submitted')
    }

    else {
        renderQrCode(url);
        downloadFile(url);
    };
}
);

//function to render QR code and URL
function renderQrCode(i) { // i is used as the arbitrary parameter name for passing argument
    const qr = qrcode(typeNumber, errorCorrectionLevel); // by declaring variable in the function, it is refreshed each time the function runs
    const urlPreview = document.getElementById('urlPreview');
    const placeHolder = document.getElementById('placeHolder');

    qr.addData(i); // add the url input as QR data
    qr.make(); // make the QR code

    const svgString = qr.createSvgTag();
    qrFile = svgString;

    placeHolder.innerHTML = svgString; // render the QR as SVG and place in Div
    urlPreview.textContent = i; // displays url used for qr code

};

function downloadFile() { // no need to use i argument since it's not used anywhere in function
    const downloadLink = document.querySelector('#downloadLink');
    const blob = new Blob([qrFile], {type: 'image/svg+xml'});
    const hrefUrl = URL.createObjectURL(blob);
    
    downloadLink.href = hrefUrl;
    downloadLink.download = 'qr-code.svg';
    downloadLink.innerHTML = 'Download File';


    /*    
    if (i === '') {
        fileDownload.innerHTML = '';
    }

    if (i === 'example.com') {
        fileDownload.innerHTML = '';
    }

    else {
        fileDownload.innerHTML = 'Download File';
    }
    */    
}

renderQrCode('example.com'); // starting example qr code

/*
Pseudocode for creating the download feature:

Get the generated SVG string
Turn it into a downloadable file
Attach that file to a download button

*/