const getPage7Data = async () => {
    const response = await fetch('https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/pages', {
        method: 'GET'
    });

    const data = await response.json();
    console.log(data);
    return data;

};

export default getPage7Data;