const BASE_URL = "https://fakestoreapi.com";

const postData = async (path, data, token) => {
  try {
    const reponse = await fetch(`${BASE_URL}/${path}`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${token} `,
      },
    });
    const json = await reponse.json();
    return json;
  } catch (error) {
    alert("An error occured");
  }
};

const getData = async (path) => {
  try {
    const response = await fetch(`${BASE_URL}/${path}`);
    const json = await response.json();
    return json;
  } catch (error) {
    alert("An error occured");
  }
};

export { postData, getData };
