import notifier from "node-notifier"
import { initializeApp } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import "dotenv/config"

let bancoDeDados

try {
    initializeApp()

        bancoDeDados = getFirestore

        notifier.notify({
            title:"superflix",
            menssage: "BANCO CONECTADO"
        })

} catch (erro) {
    console.log(erro.menssage )
}

export { bancoDeDados }
