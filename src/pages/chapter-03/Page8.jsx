import { useState, useEffect } from 'react';
import Page8Intro from '../../components/chapter-03/Page8Intro.jsx';
import LanguageTimeline from '../../components/chapter-03/LanguageTimeline.jsx';
import Page8Ending from '../../components/chapter-03/Page8Ending.jsx';
import Chapter03Navigation from '../../components/chapter-03/Chapter03Navigation.jsx';
import { ROUTES } from '../../routes.js';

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
            <Page8Ending page={page} next={ROUTES.ch3Page3} />
            <Chapter03Navigation
                pageNumber="08"
                previous={{ label: "SPEAKING IN 0s AND 1s", to: ROUTES.ch3Page1 }}
                next={{ label: "THE WORLD RUNS ON CODE", to: ROUTES.ch3Page3 }}
            />
        </>
    );
}

export default Page8;