<script lang="ts">
	import { goto } from '$app/navigation';
	import type { List } from '$lib/model';
	import { listsStore, createList, renameList, deleteList } from '$lib/store';

	let name = '';

	function percent(l: List) {
		const total = l.todos.length;
		const done = l.todos.filter((t) => t.completed === 'done').length;
		return total === 0 ? 0 : Math.round((done / total) * 100);
	}
</script>

<h1>SAW TODO</h1>

<div class="container">
	<input
		type="text"
		class="text-input"
		placeholder="Inserisci lista..."
		bind:value={name}
		on:keydown={(e) => {
			if (e.key === 'Enter') {
				createList(name);
				name = '';
			}
		}}
	/>

	{#each $listsStore as l (l.id)}
		<div class="list">
			<div class="list-title">
				<span class="title">{l.name}</span>

				<div>
					<button
						class="btn"
						type="button"
						on:click={() => {
							const n = prompt('Nuovo nome lista:', l.name);
							if (n) renameList(l.id, n);
						}}
						aria-label="Rename"
					>
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
							<path
								d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"
							/>
						</svg>
					</button>

					<button
						class="btn"
						type="button"
						on:click={() => goto(`/lists/${l.id}`)}
						aria-label="Open"
					>
						<!-- incolla SVG freccia -->
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
							<path
								d="M0 256a256 256 0 1 0 512 0A256 256 0 1 0 0 256zM281 385c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l71-71L136 280c-13.3 0-24-10.7-24-24s10.7-24 24-24l182.1 0-71-71c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0L393 239c9.4 9.4 24.6 0 33.9L281 385z"
							/>
						</svg>
					</button>

					<button class="btn" type="button" on:click={() => deleteList(l.id)} aria-label="Delete">
						<!-- incolla SVG X -->
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
							<path
								d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"
							/>
						</svg>
					</button>
				</div>
			</div>
			<div class="bar">
				<span class="percentage" style={`width:${percent(l)}%`} data-value={`${percent(l)}%`}>
					<span class="tooltip">{percent(l)}%</span>
				</span>
			</div>
		</div>
	{/each}
</div>
