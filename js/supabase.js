// ===============================
// Supabase Client
// ===============================

const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

// ===============================
// 링크 조회
// ===============================

async function getLinks(includeHidden = false) {

    let query = supabase
        .from("links")
        .select("*")
        .order("display_order", {
            ascending: true
        });

    if (!includeHidden) {
        query = query.eq("hidden", false);
    }

    const { data, error } = await query;

    if (error) {
        console.error(error);
        alert(error.message);
        return [];
    }

    return data ?? [];
}


// ===============================
// 링크 추가
// ===============================

async function addLink(title, url, hidden = false) {

    const { error } = await supabase
        .from("links")
        .insert([
            {
                title: title,
                url: url,
                hidden: hidden
            }
        ]);

    if (error) {
        console.error(error);
        alert(error.message);
        return false;
    }

    return true;
}


// ===============================
// 링크 수정
// ===============================

async function updateLink(id, values) {

    const { error } = await supabase
        .from("links")
        .update(values)
        .eq("id", id);

    if (error) {
        console.error(error);
        alert(error.message);
        return false;
    }

    return true;
}


// ===============================
// 링크 삭제
// ===============================

async function deleteLink(id) {

    const { error } = await supabase
        .from("links")
        .delete()
        .eq("id", id);

    if (error) {
        console.error(error);
        alert(error.message);
        return false;
    }

    return true;
}


// ===============================
// 순서 저장
// ids = [5,2,7,1]
// ===============================

async function saveOrder(ids) {

    for (let i = 0; i < ids.length; i++) {

        const { error } = await supabase
            .from("links")
            .update({
                display_order: i + 1
            })
            .eq("id", ids[i]);

        if (error) {
            console.error(error);
            return false;
        }

    }

    return true;

}