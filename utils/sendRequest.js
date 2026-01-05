const sendRequest = (res, message, status, status_code, data) => {

    const resObj = {
        ...(message && { message }),
        ...(status && { status }),
        ...(status_code && { status_code }),
        ...(data && { data })
    }

    return res.status(status_code).json(resObj);
}

export default sendRequest;