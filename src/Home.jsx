import React, {useEffect, useState} from 'react';
import Colors from './Color';
import axios from 'axios';


const Home=()=>{
    const [Data, setData]=useState({
        Company: '',
        Description:''
    })
    const [colorsData, setColorsData]=useState([])
    useEffect(()=>{
        axios.get('https://reqres.in/api/unknown', { headers:{ 'x-api-key': 'reqres_485f8148ef044b95ab46a4fc63c85691'}})
            .then(res=>{
                console.log(res);
                let companyName="Nikita WOOHOO";
                let companyDesc="We have great fun books!";
                setData({Company: companyName,Description:companyDesc})
                setColorsData(res.data.data)
            })
            .catch(err=>{
                console.log(err);
            })
    },[])

    return(
        <>
            <h1>{Data.Company}</h1>
            <p>{Data.Description}</p>
            <Colors data={colorsData}/>
        </>
    )
}

export default Home;