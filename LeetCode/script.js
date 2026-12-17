console.log(`LEETCODE`);
console.log(`26. Remove Duplicates from Sorted Array`);

var nums = [0,0,1,1,1,2,2,3,3,4];
var otherNums = [];

var removeDuplicates = function(nums){

    otherNums.push(nums[0]);
    console.log(`Tamanho array ${nums.length}`)
    for(let i = 1; i < nums.length; i++){
        let o = i;

        while(nums[i - 1] >= nums[o]){
            o++;
        }

        console.log("o " + o);

        if(nums[o] == nums[i - 1] + 1 && o < nums.length){
            nums[i] = nums[o];
        }
    }


}

console.log(removeDuplicates(nums));
console.log(nums);
console.log(`${otherNums}`);



