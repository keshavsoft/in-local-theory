async function fetchData(inUrl){let localResponse=await fetch(inUrl);let localJson=await localResponse.json();return localJson}
