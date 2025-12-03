const LENGTH = 5;

export const randomId = () => {
    let id = "";
    const vars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
    for (let i = 0; i <= LENGTH; i++) {
        const rndm = Math.floor(Math.random() * (vars.length))
        id += vars[rndm];
    }
    return id
}

