// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

export const JsonPlaceHolder = async (req, res) => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );
    const data = response.json();
    return data;
  } catch (err) {
    return err;
  }
};
