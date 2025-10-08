CREATE DATABASE db_locadora_filme_ds2m_25_2;

USE db_locadora_filme_ds2m_25_2;

CREATE TABLE tbl_filme (
	id				INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
	nome			VARCHAR(100) NOT NULL,
	sinopse			TEXT,
	data_lancamento	DATE,
	duracao			TIME NOT NULL,
	orcamento		DECIMAL(10,2) NOT NULL,
	trailer			VARCHAR(200),
	capa			VARCHAR(200) NOT NULL
);

insert into tbl_filme(nome, sinopse, data_lancamento, duracao, orcamento, trailer, capa)
values('O Castelo Animado',
		'Sofia é uma jovem de 18 anos que trabalha na chapelaria de seu pai. Em uma de suas raras idas à cidade ela conhece Hauru, um mágico bastante sedutor mas de caráter duvidoso. Ao confundir a relação existente entre eles, uma feiticeira lança sobre Sofia uma maldição que faz com que ela tenha 90 anos. Desesperada, Sofia foge e termina por encontrar o Castelo Animado de Hauru. Escondendo sua identidade, ela consegue ser contratada para realizar serviços domésticos no local, se envolvendo com os demais moradores do castelo.',
		'2005-08-05',
		'01:59',
		'2.400',
		'https://www.youtube.com/watch?v=iM9pZ01J7Lc',
		'https://br.web.img3.acsta.net/c_310_420/pictures/15/03/26/16/44/393405.jpg');
		
insert into tbl_filme(nome, sinopse, data_lancamento, duracao, orcamento, trailer, capa)
values('Como Treinar o seu Dragão',
		'Na acidentada ilha de Berk, onde vikings e dragões convivem em constante conflito, vive Soluço (Mason Thames), um jovem imaginativo e subestimado pelo pai, o Chefe Stoico (Gerard Butler). Diferente de seus conterrâneos, Soluço não possui habilidade para caçar dragões, mas busca provar seu valor. Tudo muda quando ele derruba um temido Fúria da Noite, mas, em vez de matá-lo, forma uma improvável amizade com o dragão, a quem chama de Banguela. Esse laço revela a verdadeira natureza dos dragões, desafiando séculos de tradições e crenças da sociedade viking. Com a corajosa Astrid (Nico Parker) e o excêntrico ferreiro Bocão Bonarroto (Nick Frost), Soluço lidera uma jornada de transformação, questionando o medo que separa os dois mundos. Quando uma antiga ameaça ressurge, colocando em risco tanto os vikings quanto os dragões, a amizade de Soluço e Banguela se torna a única esperança de unir os dois lados. A história aborda coragem, liderança e a busca pela paz, enquanto redefine o significado de heroísmo. Baseado na animação da DreamWorks, Como Treinar o Seu Dragão, este live-action traz ação, emoção e um olhar renovado sobre a clássica jornada do jovem viking que ousou mudar o destino de sua vila.',
		'2025-06-12',
		'02:05',
		'165.000',
		'https://www.youtube.com/watch?v=HIbwgbbJzSs',
		'https://br.web.img2.acsta.net/c_310_420/img/2c/59/2c5907be8f52c06b3cba679cd43d2ed7.jpg');
		
