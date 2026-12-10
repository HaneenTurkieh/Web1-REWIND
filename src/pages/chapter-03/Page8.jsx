import { useState, useEffect } from 'react';
import Page8Intro from '../../components/chapter-03/Page8Intro.jsx';
import LanguageTimeline from '../../components/chapter-03/LanguageTimeline.jsx';
import Page8Ending from '../../components/chapter-03/Page8Ending.jsx';

function Page8() {

    const [page, setPage] = useState({});

    const fetchData = async () => {
        const response = await fetch("https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/chapter3/2");
        const data = await response.json();
        setPage(data);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <Page8Intro page={page} />
            <LanguageTimeline page={page} />
            <Page8Ending page={page} />
        </>
    );
}

export default Page8;