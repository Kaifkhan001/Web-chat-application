function getTime (){
    const now = new Date();

    // Get hours and minutes
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");

    const time = `${hours}:${minutes}`;
    console.log(time); // e.g. "03:55"
    return time;
}

export default getTime;