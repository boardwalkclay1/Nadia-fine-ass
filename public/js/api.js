const API_URL = "";

export async function api(
    endpoint,
    method = "GET",
    body = null
){

    const token =
    localStorage.getItem("token");

    const response =
    await fetch(
        API_URL + endpoint,
        {
            method,

            headers:{
                "Content-Type":"application/json",
                "Authorization":
                token
                ? `Bearer ${token}`
                : ""
            },

            body:
            body
            ? JSON.stringify(body)
            : undefined
        }
    );

    if(!response.ok){
        throw new Error(
            await response.text()
        );
    }

    return response.json();
}
