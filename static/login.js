

$('#loginForm').submit(async function (e) {
    e.preventDefault();
    e.preventDefault();

    const email = $('#email').val();
    const password = $('#password').val();

    const payload = {
        "email": email,
        "password": password,
    };
    console.log("Payload about to send is ==> ", payload)

    const submitBtn = document.getElementById('submitBtn');
    const progressCircle = document.querySelector('.progress-circle-container');


    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    progressCircle.style.display = 'block';



    const response = await httpRequests(payload, "http://localhost:8080/login",
    // const response = await httpRequests(payload, "https://api.test.getripay.com/compliance/api/v1/get_actions",
        submitBtn,
        progressCircle
    )
        .then(data => {
            alert('Login successfully!');
            console.log("data gotten is ", data);
            submitBtn.disabled = false;
            progressCircle.style.display = 'none';
            submitBtn.textContent = 'Submit';
            const gottenId = data["id"]
            sessionStorage.setItem('id', (gottenId).toString());
            window.location.href = ("Menu.html")

        })
        .catch(error => {
            console.log("Failed to login")
            alert('Error submitting report: ' + error.message);
            submitBtn.disabled = false;
            progressCircle.style.display = 'none';
            submitBtn.textContent = 'Submit';
        });
});


async function httpRequests(payload, url, submitBtn, progressCircle) {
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


