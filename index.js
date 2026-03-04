const oblicz_btn = document.querySelector('koszta')

oblicz_btn.addEventListener("click", (e) => {
    e.preventDefault()

    const miejsce = document.querySelector("#p1").value
    const liczba_dorosli = document.querySelector("#p2").value
    const liczba_dzieci = document.querySelector("#p2").value
    const termin = document.querySelector("#p3").value
    const ulga = document.querySelector("input[name='ulga']:checked").value

    const koszta_wycieczki = document.querySelector("#kos")
    const dzien_wycieczki = document.querySelector('#zta')
    
    dzien_wycieczki.textContent = termin

    koszta_wycieczki.textContent = 10000 * (ulga*0.01) + "zł"
})