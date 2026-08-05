<script lang="ts">
import { onMount } from "svelte";

import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";
import { getPostUrlBySlug } from "../utils/url-utils";

type ArchivePost = {
	slug: string;
	title: string;
	url?: string;
	published: string;
	tags: string[];
	category: string | null;
};

type Group = {
	year: number;
	posts: ArchivePost[];
};

export let sortedPosts: ArchivePost[] = [];

let groups: Group[] = [];

function getFilters() {
	const params = new URLSearchParams(window.location.search);
	return {
		categories: params.has("category") ? params.getAll("category") : [],
		tags: params.has("tag") ? params.getAll("tag") : [],
		uncategorized: params.has("uncategorized"),
	};
}

function normalizeDate(date: string) {
	return new Date(date);
}

function formatDate(date: string) {
	const normalizedDate = normalizeDate(date);
	const month = (normalizedDate.getMonth() + 1).toString().padStart(2, "0");
	const day = normalizedDate.getDate().toString().padStart(2, "0");
	return `${month}-${day}`;
}

function formatTag(tagList: string[]) {
	return tagList.map((tag) => `#${tag}`).join(" ");
}

function buildGroups(posts: ArchivePost[]) {
	const grouped = posts.reduce(
		(acc, post) => {
			const year = normalizeDate(post.published).getFullYear();
			if (!acc[year]) acc[year] = [];
			acc[year].push(post);
			return acc;
		},
		{} as Record<number, ArchivePost[]>,
	);

	return Object.keys(grouped)
		.map((yearStr) => {
			const year = Number.parseInt(yearStr, 10);
			return {
				year,
				posts: grouped[year],
			};
		})
		.sort((a, b) => b.year - a.year);
}

onMount(() => {
	const { categories, tags, uncategorized } = getFilters();
	let filteredPosts = sortedPosts;

	if (tags.length > 0) {
		filteredPosts = filteredPosts.filter((post) =>
			post.tags.some((tag) => tags.includes(tag)),
		);
	}

	if (categories.length > 0) {
		filteredPosts = filteredPosts.filter(
			(post) => post.category && categories.includes(post.category),
		);
	}

	if (uncategorized) {
		filteredPosts = filteredPosts.filter((post) => !post.category);
	}

	groups = buildGroups(filteredPosts);
});
</script>

<div class="card-base px-8 py-6">
    {#if groups.length === 0}
        <div class="transition text-50 text-center py-8">
            No posts
        </div>
    {/if}

    {#each groups as group}
        <div>
            <div class="flex flex-row w-full items-center h-[3.75rem]">
                <div class="w-[15%] md:w-[10%] transition text-2xl font-bold text-right text-75">
                    {group.year}
                </div>
                <div class="w-[15%] md:w-[10%]">
                    <div class="h-3 w-3 bg-none rounded-full outline outline-[var(--primary)] mx-auto -outline-offset-[2px] z-50 outline-3"></div>
                </div>
                <div class="w-[70%] md:w-[80%] transition text-left text-50">
                    {group.posts.length} {i18n(group.posts.length === 1 ? I18nKey.postCount : I18nKey.postsCount)}
                </div>
            </div>

            {#each group.posts as post}
                <a
                    href={post.url ?? getPostUrlBySlug(post.slug)}
                    aria-label={post.title}
                    class="group btn-plain !block h-10 w-full rounded-lg hover:text-[initial]"
                >
                    <div class="flex flex-row justify-start items-center h-full">
                        <div class="w-[15%] md:w-[10%] transition text-sm text-right text-50">
                            {formatDate(post.published)}
                        </div>

                        <div class="w-[15%] md:w-[10%] relative dash-line h-full flex items-center">
                            <div class="transition-all mx-auto w-1 h-1 rounded group-hover:h-5 bg-[oklch(0.5_0.05_var(--hue))] group-hover:bg-[var(--primary)] outline outline-4 z-50 outline-[var(--card-bg)] group-hover:outline-[var(--btn-plain-bg-hover)] group-active:outline-[var(--btn-plain-bg-active)]"></div>
                        </div>

                        <div class="w-[70%] md:max-w-[65%] md:w-[65%] text-left font-bold group-hover:translate-x-1 transition-all group-hover:text-[var(--primary)] text-75 pr-8 whitespace-nowrap overflow-ellipsis overflow-hidden">
                            {post.title}
                        </div>

                        <div class="hidden md:block md:w-[15%] text-left text-sm transition whitespace-nowrap overflow-ellipsis overflow-hidden text-30">
                            {formatTag(post.tags)}
                        </div>
                    </div>
                </a>
            {/each}
        </div>
    {/each}
</div>

