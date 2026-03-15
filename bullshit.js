export default {
  async fetch(request) {
    const url = new URL(request.url)

    const target = "https://nathanstehling42.wixsite.com/zammmer" // site you want to mask

    const newUrl = target + url.pathname + url.search

    return fetch(newUrl, request)
  }
}