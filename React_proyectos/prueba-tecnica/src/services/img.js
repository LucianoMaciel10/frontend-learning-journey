export const getRandomImg = async (fact) => {
  const firstWord = fact.split(' ')[0]
  const res = await fetch(`https://cataas.com/cat/says/${firstWord}?json=true`)
  const dataJson = await res.json()
  const imgId = dataJson._id
  const imageURL = `https://cataas.com/cat/says/${firstWord}?id=${imgId}`
  return imageURL
}
