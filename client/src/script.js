import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "/src/style.css";
import { get } from 'node:http';

const button = document.getElementById("btnSend");
function init() {
    button.addEventListener("click", addNumber)
    button.disabled =true;
    getData(); 
    button.disabled =false;
}

async function addNumber() {
    button.disabled =true;
    const response = await fetch("/add");
    if (response.ok) {
        button.disabled =false;
        getData();
    }


}

async function getData() {
    const response =await fetch("/bufogescount.txt");
    const number = await response.text();
    document.getElementById("counter").textContent =number;
}

document.addEventListener("DOMContentLoaded", init);