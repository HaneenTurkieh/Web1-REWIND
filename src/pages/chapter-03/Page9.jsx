import { useState, useEffect } from 'react';
import Page9Intro from '../../components/chapter-03/Page9Intro.jsx';
import LanguageComparison from '../../components/chapter-03/LanguageComparison.jsx';
import RealWorldApplications from '../../components/chapter-03/RealWorldApplications.jsx';
import Page9Ending from '../../components/chapter-03/Page9Ending.jsx';
import Chapter03Navigation from '../../components/chapter-03/Chapter03Navigation.jsx';
import { ROUTES } from '../../routes.js';

function Page9() {

    const [page, setPage] = useState({});

    const fetchData = async () => {
        const response = await fetch("https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/chapter3/3");
        const data = await response.json();
        setPage(data);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
        <Page9Intro page={page} />
        <LanguageComparison page={page} />
        <RealWorldApplications page={page} />
        <Page9Ending page={page} next={ROUTES.ch4Page1} />
        <Chapter03Navigation
            pageNumber="09"
            previous={{ label: "THE LANGUAGE REVOLUTION", to: ROUTES.ch3Page2 }}
            next={{ label: "CH 04 — THE CONNECTED WORLD", to: ROUTES.ch4Page1 }}
        />
        </>
    );
}

export default Page9;