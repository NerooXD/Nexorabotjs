const fetchVideos = async (queryObject) => {
    const channel = queryObject[Math.floor(Math.random() * queryObject.length)];
    const options = {
        method: 'GET',
        url: `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&channelId=${channel}&order=date&type=video&key=...`

    };
    const result = await axios(options)
    return result.data
}

module.exports = {
    fetchVideos
};