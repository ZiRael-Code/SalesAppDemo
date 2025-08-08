
function downloadReport() {
    const table = document.querySelector('.table100');
    const html = table.outerHTML;
    const blob = new Blob([html], {type: 'text/html'});
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'sales_report.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', loadTable);

function loadTable() {
    const rows = document.querySelector('#tableRow');
    const tableBody = document.querySelector('#tableBody');
    const object = JSON.parse(sessionStorage.getItem('tableData'));
    const objectList = object["matchSales"];
    console.log("Object list beign ", objectList)
    const totalMatchElement = document.getElementById('totalMatch');

    tableBody.innerHTML = '';
    totalMatchElement.textContent = objectList.length;



    objectList.forEach(obj => {
        const newRow = rows.cloneNode(true);
        newRow.id = '';

        const truncateText = (text, columnClass) => {
            if (!text) return '';
            const maxLength = 9;
            return text.length > maxLength ?
                text.substring(0, maxLength - 1) + '...' :
                text;
        };

        newRow.querySelector('#itemCode').textContent = truncateText(obj["itemCode"] || '', 'column1');
        newRow.querySelector('#reference').textContent = truncateText(obj.reference || '', 'column2');
        newRow.querySelector('#description').textContent = truncateText(obj.itemDescription || '', 'column3');
        newRow.querySelector('#client').textContent = truncateText(obj.client || '', 'column4');
        newRow.querySelector('#quantity').textContent = truncateText(obj.totalQuantity || '', 'column5');
        newRow.querySelector('#unitPrice').textContent = truncateText(obj.unitPrice || '', 'column6');
        newRow.querySelector('#discount').textContent = truncateText(obj.discount || '', 'column7');
        newRow.querySelector('#revenueWit').textContent = truncateText(obj.revenueWithout || '', 'column8');
        newRow.querySelector('#taxes').textContent = truncateText(obj.taxes || '', 'column9');
        newRow.querySelector('#grossRev').textContent = truncateText(obj.grossRevenue || '', 'column10');
        newRow.querySelector('#taxCode').textContent = truncateText(obj.taxCode || '', 'column11');
        newRow.querySelector('#vat').textContent = truncateText(obj.vat || '', 'column12');
        newRow.querySelector('#priceRate').textContent = truncateText(obj.priceRate || '', 'column13');
        newRow.querySelector('#seller').textContent = truncateText(obj.seller || '', 'column14');
        newRow.querySelector('#cost').textContent = truncateText(obj.cost || '', 'column15');
        newRow.querySelector('#tipo').textContent = truncateText(obj.tipo || '', 'column16');
        newRow.querySelector('#dateTime').textContent = truncateText(obj.dateTime || '', 'column17');

        tableBody.appendChild(newRow);
    });

    const headerScroll = document.querySelector('.table100-head');
    const bodyScroll = document.querySelector('.table100-body');

    headerScroll.addEventListener('scroll', function() {
        bodyScroll.scrollLeft = this.scrollLeft;
    });

    bodyScroll.addEventListener('scroll', function() {
        headerScroll.scrollLeft = this.scrollLeft;
    });

    document.querySelector('#downloadReport').addEventListener('click', downloadReport);
}

