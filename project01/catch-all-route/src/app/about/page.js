export const metadata = {
    title: "About",
}

const About = async ({params, searchParams}) => {
    const param =  await params;
    const searchParam = await searchParams;

    console.log("param", param);
    console.log("searchParam", searchParam);
        
    return (
        <h1>is is about page</h1>
    );
}

export default About;