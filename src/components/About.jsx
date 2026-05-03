function About ({image, about}) {
    return (
        <aside>
            {/* Blog logo image with accessible alt text */}
            <img src="{image}" alt="blog logo" />
             {/* Blog description */}
            <p>{about}</p>
        </aside>
    );
}
export default About;
