function Log(stack, level, package_name, message) {
    const logData = {
        stack: String(stack).toLowerCase(),
        level: String(level).toLowerCase(),
        package: String(package_name).toLowerCase(),
        message: message
    };
    const TEST_SERVER_URL = "http://4.224.186.213/evaluation-service/logs"; 
    fetch(TEST_SERVER_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(logData)
    })
    .then(response => {
        if (!response.ok) {
            console.error(`Logger Failed: Status ${response.status}`);
        } else {
            console.log("Log successfully sent to evaluation server.");
        }
    })
    .catch(error => {
        console.error('Error while sending log to server:', error);
    });
}
module.exports = { Log };