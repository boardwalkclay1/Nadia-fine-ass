const API_BASE = "";

export async function api(
    endpoint,
    method = "GET",
    data = null
){

    const token =
    localStorage.getItem("token");

    const options = {
        method,
        headers:{
            "Content-Type":"application/json",
            "Authorization":token || ""
        }
    };

    if(data){
        options.body =
        JSON.stringify(data);
    }

    const response =
    await fetch(
        API_BASE + endpoint,
        options
    );

    const json =
    await response.json();

    if(!response.ok){
        throw new Error(
            json.error ||
            json.message ||
            "Request failed"
        );
    }

    return json;
}
