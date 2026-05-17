import ContentLoader from "react-content-loader"

const SidebarCartLoader = (props: any) => (
    <ContentLoader
        speed={2}
        width={340}
        height={84}
        viewBox="0 0 340 84"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
        {...props}
    >
        <rect x="7" y="6" rx="0" ry="0" width="0" height="8" />
        <rect x="8" y="1" rx="0" ry="0" width="80" height="80" />
        <rect x="104" y="3" rx="0" ry="0" width="100" height="12" />
        <rect x="118" y="4" rx="0" ry="0" width="1" height="3" />
        <rect x="231" y="3" rx="0" ry="0" width="100" height="12" />
        <rect x="104" y="29" rx="0" ry="0" width="76" height="12" />
        <circle cx="114" cy="64" r="10" />
        <circle cx="171" cy="64" r="10" />
    </ContentLoader>
)

export default SidebarCartLoader;