export default async function handler(req, res) {
    const code = req.query.code;

    if (!code) {
        return res.status(400).json({ error: "No code" });
    }

    const unityRedirect = `mygame://discord?code=${code}`;

    res.setHeader("Location", unityRedirect);
    res.status(302).end();
}