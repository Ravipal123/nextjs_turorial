import { notFound } from "next/navigation";

export async function generateMetadata({params}) {
    const {Id} = await params;

    return {
        title: `Blog ${Id}`,
    }
}

const Page = async({params, searchParams}) => {
    const {Id} = await params;
    const searchParam = await searchParams;

    console.log(Id);

    if(Id[0] === "test"){
        notFound();
    }

    return (
        <h1>This is Id page</h1>
    );
};

export default Page;