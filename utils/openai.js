import "dotenv/config";

const getOpenAPiResponse = async(message) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`;

  const options = {
    method : "POST",
    headers : {
        "Content-Type" : "application/json",
        "x-goog-api-key" : process.env.GEMINI_API_KEY,
    },
    body : JSON.stringify({
        contents : [
            {
                role : "user",
                parts : [{text : message}],
            },
        ],
    }),
};

try{
    const response = await fetch(url , options);
    const data = await response.json();

    if(!response.ok){
        console.log(data);
        return res.status(response.status).json({error : data.error?.message});

    }
    
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from the model.";
   
}
   catch(error){
     console.log(error);
     res.status(500).json({error : "An error occurred while processing"});
   }
    
}

export default getOpenAPiResponse;