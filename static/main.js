
// Existing file upload code
$('#chooseFile').bind('change', function () {
	var filename = $("#chooseFile").val();
	if (/^\s*$/.test(filename)) {
		$(".file-upload").removeClass('active');
		$("#noFile").text("No file chosen...");
	}
	else {
		$(".file-upload").addClass('active');
		$("#noFile").text(filename.replace("C:\\fakepath\\", ""));
	}
});

$('#fAndmDataForm').submit(async function (e) {
	e.preventDefault();

	const startDate = $('#startDate').val();
	const endDate = $('#endDate').val();
	const id = JSON.parse(sessionStorage.getItem('id'));

	const payload = {
		"startDate": startDate,
		"endDate": endDate,
		"id": id
	};
	const submitBtn = document.getElementById('submitBtn');
	const progressCircle = document.querySelector('.progress-circle-container');


		submitBtn.disabled = true;
		submitBtn.textContent = 'Processing...';
		progressCircle.style.display = 'block';



	const response = await httpRequest(payload, "http://localhost:8080/fetchStatementMatchSales",
		submitBtn,
		progressCircle)
		.then(data => {
		alert('Report submitted successfully!');
		submitBtn.disabled = false;
		progressCircle.style.display = 'none';
		submitBtn.textContent = 'Submit';
		sessionStorage.setItem('tableData', JSON.stringify(data));
		window.location.href = ("Table.html")
	})
		.catch(error => {
			console.log("Failed")
			alert('Error submitting report: ' + error.message);
			submitBtn.disabled = false;
			progressCircle.style.display = 'none';
			submitBtn.textContent = 'Submit';
		});
	// else {
		// setTimeout(await function () {
		// 	submitBtn.disabled = false;
		// 	progressCircle.style.display = 'none';
		// 	submitBtn.textContent = 'Submit';
		// },2000)
	// }
});


$('#fAndsDataForm').submit(async function (e) {
	e.preventDefault();

	const startDate = $('#startDate').val();
	const endDate = $('#endDate').val();
	const accountNumber = $('#accountNumber').val();
	const id = JSON.parse(sessionStorage.getItem('id'));

	const payload = {
		"id": id,
		"accountNumber": accountNumber,
		"startDate": startDate,
		"endDate": endDate
	};

	console.log("Payload about to send is => ", payload)

	const submitBtn = document.getElementById('submitBtn');
	const progressCircle = document.querySelector('.progress-circle-container');


	submitBtn.disabled = true;
	submitBtn.textContent = 'Processing...';
	progressCircle.style.display = 'block';



	const response = await httpRequest(payload, "http://localhost:8080/fetchAndRecordStatement",
		submitBtn,
		progressCircle
		)
		.then(data => {
		alert('Submitted successfully!');
		submitBtn.disabled = false;
		progressCircle.style.display = 'none';
		submitBtn.textContent = 'Submit';
	})
		.catch(error => {
			console.log("Failed")
			alert('Error submitting report: ' + error.message);
			submitBtn.disabled = false;
			progressCircle.style.display = 'none';
			submitBtn.textContent = 'Submit';
		});
	// else {
		// setTimeout(await function () {
		// 	submitBtn.disabled = false;
		// 	progressCircle.style.display = 'none';
		// 	submitBtn.textContent = 'Submit';
		// },2000)
	// }
});

$('#msDataForm').submit(async function (e) {
	e.preventDefault();

	const startDate = $('#startDate').val();
	const endDate = $('#endDate').val();
	const id = JSON.parse(sessionStorage.getItem('id'));
	console.log("id gotten is ", id)
	const payload = {
		"startDate": startDate,
		"endDate": endDate,
		"id":id
	};

	const submitBtn = document.getElementById('submitBtn');
	const progressCircle = document.querySelector('.progress-circle-container');


	submitBtn.disabled = true;
	submitBtn.textContent = 'Processing...';
	progressCircle.style.display = 'block';



	const response = await httpRequest(payload, "http://localhost:8080/getMatchSalesReport",
		submitBtn,
		progressCircle
		)
		.then(data => {
			// alert('Report submitted successfully!');
			submitBtn.disabled = false;
			progressCircle.style.display = 'none';
			submitBtn.textContent = 'Submit';
			sessionStorage.setItem('tableData', JSON.stringify(data));
			window.location.href = ("Table.html")
		})
		.catch(error => {
			console.log("Failed")
			alert('Error submitting matching statement: ' + error.message);
			submitBtn.disabled = false;
			progressCircle.style.display = 'none';
			submitBtn.textContent = 'Submit';
		});
	// if (!(response instanceof String)) {
	// 	await alert("Data submitted successfully!");
	// 	console.log("Response not null ")
	// 	submitBtn.textContent = 'Submit';
	// 	sessionStorage.setItem('tableData', JSON.stringify(response));
	// 	window.location.href = ("Table.html")
	// }else {
	// 	console.log("it string error")
	// 	await alert(response);
	// }
	// else {
		// setTimeout(await function () {
		// 	submitBtn.disabled = false;
		// 	progressCircle.style.display = 'none';
		// 	submitBtn.textContent = 'Submit';
		// },2000)
	// }
});


$('#urDataForm').submit(function(e) {
	e.preventDefault();
	const fileInput = $('#chooseFile')[0];

	if (fileInput.files.length === 0) {
		alert('Please select a file');
		return;
	}

	const file = fileInput.files[0];

	const reader = new FileReader();
	reader.onload = async function (event) {
		const fileBase64 = event.target.result.split(',')[1];

		const payload = {
			fileName: file.name,
			fileType: file.type,
			fileData: fileBase64,
			filePat: ""
		};

		const submitBtn = document.getElementById('submitBtn');
		const progressCircle = document.querySelector('.progress-circle-container');


		submitBtn.disabled = true;
		submitBtn.textContent = 'Processing...';
		progressCircle.style.display = 'block';

		console.log("in here")

		const response = await httpRequest(payload,
			"http://localhost:8080/uploadReport",
			submitBtn,
			progressCircle
			)
			.then(data => {
				 alert('Report submitted successfully!');
				submitBtn.disabled = false;
				progressCircle.style.display = 'none';
				submitBtn.textContent = 'Submit';
				console.log("Success with data =>", data)
			})
			.catch(error => {
				console.log("Failed")
				alert('Error submitting report: ' + error.message);
				submitBtn.disabled = false;
				progressCircle.style.display = 'none';
				submitBtn.textContent = 'Submit';
				console.error("Error is",error);

			});
		// await alert(response);
		// if (response != null) {
		// 	submitBtn.textContent = 'Submit';
		// 	alert("Report Upload Successfully")
		// }else {
		// 	setTimeout(function () {
		// 		submitBtn.disabled = false;
		// 		progressCircle.style.display = 'none';
		// 		submitBtn.textContent = 'Submit';
		// 	})
		// }

	}
	reader.readAsDataURL(file);

});





document.getElementById("uploadMatchSales").addEventListener("click", ()=>{
	window.location.href = ("FetchMatchSales.html")
})
document.getElementById("fetchSaveStatement").addEventListener("click", ()=>{
	window.location.href = ("fetchSaveStatement.html")
})
document.getElementById("uploadReport").addEventListener("click", ()=>{
	window.location.href = ("UploadReport.html");
})
document.getElementById("matchSales").addEventListener("click", ()=>{
	window.location.href = ("MatchSales.html")
})

async function httpRequest(payload, url, submitBtn, progressCircle) {
	try {
		submitBtn.disabled = true;
		submitBtn.textContent = 'Processing...';
		progressCircle.style.display = 'block';

		const response = await fetch(url, {
			method: 'POST',
			// method: 'GET',
			headers: {
				'Content-Type': 'application/json'
			}
			,
			body: JSON.stringify(payload)
		});

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const data = await response.json();
		return data;

	} catch (error) {
		console.error("Request failed:", error);
		throw error;
	} finally {
		submitBtn.disabled = false;
		submitBtn.textContent = 'Submit';
		progressCircle.style.display = 'none';
	}
}






//
// document.addEventListener('DOMContentLoaded', function() {
//
// });
