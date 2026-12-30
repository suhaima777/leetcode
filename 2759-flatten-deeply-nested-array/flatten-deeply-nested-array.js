
var flat = function (arr, n) {
    let result=[];
    function flatten(arr,depth){
        for(let item of arr){
            if(Array.isArray(item)&& depth < n){
                flatten(item,depth + 1);
            }else{
                result.push(item);
            }
        }
    }
    flatten(arr,0);
    return result;
    
};