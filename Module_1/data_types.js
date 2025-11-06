function isDeepSubset(obj1, obj2) {
  if (typeof obj2 !== 'object' || obj2 === null) return false;

  for (let key in obj2) {
    const val1 = obj1[key];
    const val2 = obj2[key];

    if (Array.isArray(val1) && Array.isArray(val2)) {
      if (val1.length !== val2.length) return false;
      for (let i = 0; i < val2.length; i++) {
        if (!isDeepSubset({ item: val1[i] }, { item: val2[i] })) return false;
      }
    }

    else if (typeof val1 === 'object' && val1 !== null && typeof val2 === 'object' && val2 !== null) {
      if (!isDeepSubset(val1, val2)) return false;
    }

    else {
      if (val1 !== val2) return false;
    }
  }

  return true;
}


const a = {
  name: "Илья",
  profile: {
    age: 22,
    skills: ["JS", "React"],
  },
  
};

const b = {
  profile: {
    skills: ["JS", "React"]
  },
};

console.log(isDeepSubset(a, b)); 
