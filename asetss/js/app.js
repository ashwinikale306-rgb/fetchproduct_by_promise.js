
const cl = console.log;

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    });
}

function FetchProductID() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let ProdID = crypto.randomUUID();
                resolve(ProdID);
            } else {
                let err = "Error while fetching product ID";
                reject(err);
            }
        }, 1000);
    })
}

function FetchProductbyID(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let ProdObj = {
                    name: "Samsung",
                    price: 45000,
                    id: id
                }
                resolve(ProdObj);
            } else {
                let err = "Error While Fetching Product";
                reject(err);
            }
        }, 900);
    })
}

function FetchProductReviews(Obj){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if(success){
                let Reviews = ["Very Good BatteryLife", "Color is Fantastic"];
                let NewObj = {
                    ...Obj,
                    review : Reviews
                }
                resolve(NewObj);
            }else{
                let err = "Error while finding product reviews"
            }
        }, 800);
    })
}

function templating(obj){
    cl("UI Done");
}

FetchProductID()
    .then(res => {
        cl(res);
        return FetchProductbyID(res);
    }).then(res => {
        cl(res);
        return FetchProductReviews(res);
    }).then(res =>{
        cl(res);
        templating(res);
    }).catch(err => {
        cl(err);
    })


