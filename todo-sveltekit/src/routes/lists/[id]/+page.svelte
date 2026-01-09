<script lang="ts">
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';

	import { listsStore, addTodo, toggleTodo, deleteTodo } from '$lib/store';

	export let data: PageData;

	let text = '';

	$: list = $listsStore.find((l) => l.id === data.id);
</script>

{#if !list}
	<h1>SAW TODO</h1>
	<p>Lista non trovata.</p>
	<button class="btn" type="button" on:click={() => goto('/')}>Back</button>
{:else}
	<header>
		<h1>SAW TODO</h1>
		<h2>{list.name}</h2>

		<button class="btn" type="button" on:click={() => goto('/')} aria-label="Back">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
				<path
					d="M512 256A256 256 0 1 0 0 256a256 256 0 1 0 512 0zM217.4 376.9L117.5 269.8c-3.5-3.8-5.5-8.7-5.5-13.8s2-10.1 5.5-13.8l99.9-107.1c4.2-4.5 10.1-7.1 16.3-7.1c12.3 0 22.3 10 22.3 22.3l0 57.7 96 0c17.7 0 32 14.3 32 32l0 32c0 17.7-14.3 32-32 32l-96 0 0 57.7c0 12.3-10 22.3-22.3 22.3c-6.2 0-12.1-2.6-16.3-7.1z"
				/>
			</svg>
		</button>
	</header>

	<div class="container">
		<input
			type="text"
			class="text-input"
			placeholder="Inserisci todo..."
			bind:value={text}
			on:keydown={(e) => {
				if (e.key === 'Enter') {
					addTodo(data.id, text);
					text = '';
				}
			}}
		/>

		<section class="todos">
			<ul>
				{#each list.todos as t (t.id)}
					<li>
						<div class="item">
							<div>
								<input
									type="checkbox"
									checked={t.completed === 'done'}
									on:change={() => toggleTodo(data.id, t.id)}
								/>
								<span class:completed={t.completed === 'done'}>{t.text}</span>
								<button type="button" on:click={() => deleteTodo(data.id, t.id)}>&times;</button>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		</section>
	</div>
{/if}
