// 단락 평가 활용 사례

function printName(person) {
    // const name = person && person.name;
    // const name = person.name && person;
    const name = person?.name;
    console.log(name || "person이 undefined임");
}

printName();
printName({ name: "김지훈", age: "30" });